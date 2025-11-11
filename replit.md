# MV Ternos - Landing Page

## Overview
Landing page profissional para MV Ternos, uma alfaiataria masculina com 5 anos de experiência no mercado. A página é focada em conversão via WhatsApp, apresentando ternos e coletes de alta qualidade com design elegante e sofisticado inspirado em lojas de luxo.

## Recent Changes
- **Data de Criação**: 11/11/2025
- **Última Atualização**: 11/11/2025
- Implementação completa da landing page com design dark/elegante
- Configuração de design tokens (cores escuras, tipografia Playfair Display + Montserrat)
- Todas as seções integradas com imagens e vídeos externos
- Sistema de navegação smooth scroll com menu mobile hamburger
- Integração WhatsApp em todos os CTAs
- **NOVAS MELHORIAS:**
  - Hero renovado com badge "5 Anos de Excelência", título impactante e 2 CTAs
  - Animações suaves de entrada (fade-in, slide-in) em Hero
  - Nova seção "Por Que Escolher MV Ternos" com 4 cards de benefícios
  - Botão "Comprar Produto" nos cards com URL da imagem incluída na mensagem
  - Qualidade de imagens/vídeos otimizada (object-contain, sem cortes)
  - Footer simplificado focando apenas em telefone para conversão

## Project Architecture

### Frontend (React + TypeScript)
- **Design System**: 
  - Cores: Dark theme com verde WhatsApp (#25D366) como cor primária
  - Tipografia: Playfair Display (serif) para títulos, Montserrat (sans-serif) para corpo
  - Componentes: Shadcn UI com customizações
  
- **Páginas**:
  - `Home.tsx`: Página principal com todas as seções

- **Seções Principais**:
  1. **Navegação**: Header fixo com logo, menu desktop/mobile (hamburger) e botão WhatsApp
  2. **Hero Carousel**: Carrossel automático com 4 imagens, badge destaque, título impactante, 2 CTAs e animações
  3. **Apresentação da Loja**: Vídeo aéreo e interno + descrição
  4. **Ternos**: Vídeo apresentação + galeria com 6 produtos (botão "Comprar Produto")
  5. **Coletes**: Vídeo apresentação + galeria com 3 produtos (botão "Comprar Produto")
  6. **Tabelas de Medidas**: Guias visuais para ternos e coletes
  7. **Por Que Escolher MV Ternos**: 4 cards de benefícios com ícones e hover effects
  8. **Sobre**: História da empresa (5 anos) + estatísticas
  9. **Footer**: Contato (apenas telefone) focado em conversão
  10. **Botão Flutuante**: WhatsApp sempre visível com animação pulse

### Assets Externos
Todas as imagens e vídeos são carregados de URLs externas (idoxegq.sufydely.com):
- 9 imagens de produtos (6 ternos + 3 coletes)
- 3 vídeos (loja, ternos, coletes)
- 2 tabelas de medidas
- Logo e foto da loja

### WhatsApp Integration
- Número: +55 35 98433-3493
- Função helper: `getWhatsAppLink(message)` para gerar URLs sem duplicação de parâmetros
- Mensagens:
  - Padrão (CTAs gerais): "Tenho interesse nesse produto"
  - Produtos: "Tenho interesse nesse produto: [Nome]\n\nFoto do produto: [URL da imagem]"
- Botões em: Navegação desktop/mobile, Hero (2 CTAs), cards de produtos ("Comprar Produto"), seções, footer, botão flutuante

## Features
- ✅ Design responsivo (mobile, tablet, desktop)
- ✅ Menu mobile com hamburger (abre/fecha suavemente)
- ✅ Hero com badge, título impactante, 2 CTAs e animações de entrada
- ✅ Carrossel automático com controles manuais
- ✅ Navegação smooth scroll
- ✅ Cards de produtos com hover effects elegantes e botão "Comprar Produto"
- ✅ Integração completa com WhatsApp (inclui URL da imagem nos produtos)
- ✅ Vídeos de apresentação (object-contain, sem cortes)
- ✅ Imagens otimizadas (object-contain em produtos, preserva aspect ratio)
- ✅ Tabelas de medidas visuais
- ✅ Seção de benefícios com 4 cards e ícones
- ✅ Botão flutuante com animação pulse
- ✅ Header com efeito de backdrop blur ao scroll
- ✅ SEO otimizado (meta tags, Open Graph)
- ✅ Footer simplificado focado em conversão (apenas telefone)

## Tech Stack
- React 18
- TypeScript
- Tailwind CSS
- Shadcn UI
- Wouter (routing)
- Lucide React (icons)
- Express (backend - serve frontend)

## Design Guidelines
Seguindo design_guidelines.md:
- Paleta dark com acentos em verde WhatsApp
- Espaçamento consistente (sistema 4/6/8/12/16/24)
- Typography hierarchy clara
- Componentes Shadcn customizados
- Micro-interações suaves
- Foco em conversão WhatsApp
